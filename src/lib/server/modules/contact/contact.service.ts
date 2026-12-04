import { parseContactSubmission } from "@/lib/contact-validation";
import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { AppError } from "@/lib/server/errors";
import { sendAdminPushNotification } from "@/lib/server/modules/notifications/admin-push.service";
import { sendAdminContactAlert, sendContactAcknowledgement } from "@/lib/server/modules/notifications/resend.service";

// A saved enquiry must remain successful even if an email provider is unavailable.
async function acknowledgeContact(reference: string, input: ReturnType<typeof parseContactSubmission>) {
  try {
    const result = await sendContactAcknowledgement({ reference, ...input });
    if ("skipped" in result || result.error) {
      console.error("Contact acknowledgement was not sent", { reference });
    }
  } catch {
    console.error("Contact acknowledgement delivery failed", { reference });
  }
}

export async function createContactSubmission(payload: unknown) {
  const input = parseContactSubmission(payload);

  if (!hasDatabaseUrl()) {
    const id = `SC-${crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
    const delivery = await sendAdminContactAlert({ reference: id, ...input });
    if ("skipped" in delivery || delivery.error) {
      throw new AppError("We couldn’t receive your request. Please call our team or try again later.", 503, "CONTACT_UNAVAILABLE");
    }
    await acknowledgeContact(id, input);
    return { id, ...input };
  }

  const submission = await saveWithShortReference(input);
  await Promise.allSettled([
    sendAdminContactAlert({
      reference: submission.id,
      ...input
    }).then((result) => {
      if ("skipped" in result || result.error) console.error("Contact alert was not sent", { reference: submission.id });
    }).catch(() => { console.error("Contact alert delivery failed", { reference: submission.id }); }),
    acknowledgeContact(submission.id, input),
    sendAdminPushNotification({
      title: "New customer enquiry",
      body: "A new quote request is ready to review.",
      url: "/admin/enquiries",
      tag: `contact-${submission.id}`
    })
  ]);

  return submission;
}

async function saveWithShortReference(input: ReturnType<typeof parseContactSubmission>) {
  // The primary key enforces uniqueness even for simultaneous enquiries.
  // Retry collisions instead of deriving references from a count or truncating IDs.
  for (let attempt = 0; attempt < 10; attempt++) {
    const id = `SC-${String(randomInt(100_000)).padStart(5, "0")}`;
    try {
      return await getPrisma().contactSubmission.create({ data: { id, ...input } });
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
    }
  }
  // Preserve availability if the five-digit reference space becomes crowded.
  return getPrisma().contactSubmission.create({
    data: { id: `SC-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`, ...input },
  });
}

export async function listContactSubmissions({
  page = 1,
  pageSize = 20,
}: {
  page?: number;
  pageSize?: number;
} = {}) {
  const safePage = Math.max(1, Math.floor(page));
  const safePageSize = Math.min(50, Math.max(1, Math.floor(pageSize)));

  if (!hasDatabaseUrl()) {
    return { items: [], page: safePage, hasNext: false };
  }

  const submissions = await getPrisma().contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * safePageSize,
    take: safePageSize + 1,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      createdAt: true,
    },
  });

  return {
    items: submissions.slice(0, safePageSize),
    page: safePage,
    hasNext: submissions.length > safePageSize,
  };
}
import { randomInt } from "node:crypto";
import { Prisma } from "@prisma/client";
