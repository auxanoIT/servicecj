
import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";
import { paymentStatuses } from "@/lib/server/modules/orders/order.status";

export { paymentStatuses };

const paymentStatusUpdateSchema = z.object({
  status: z.enum(paymentStatuses)
});

export async function listPayments() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().payment.findMany({
    include: { order: { include: { customer: true } } },
    orderBy: { createdAt: "desc" },
    take: 100
  });
}

export async function updatePaymentStatus(id: string, payload: unknown) {
  const { status } = paymentStatusUpdateSchema.parse(payload);
  const prisma = getPrisma();

  const payment = await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.update({
      where: { id },
      data: { status },
      include: { order: true }
    });

    await tx.rentalOrder.update({
      where: { id: payment.orderId },
      data: {
        paymentStatus: status,
        ...(status === "PAID" ? { status: payment.order.status === "APPROVED" ? "APPROVED" : "UNDER_REVIEW" } : {})
      }
    });

    return tx.payment.findUniqueOrThrow({
      where: { id },
      include: { order: { include: { customer: true } } }
    });
  });

  if (status === "PAID") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-paid",
      title: "Payment confirmed",
      message: "your rental payment has been confirmed.",
      eventTitle: "Payment confirmed",
      skipIfAlreadySent: true
    });
  }
  if (status === "REFUND_PENDING") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-refund-pending",
      title: "Refund is being arranged",
      message: "your payment has been marked for a manual refund. Service Centre NG will update your tracking page when it is completed.",
      eventTitle: "Refund pending",
      skipIfAlreadySent: true
    });
  }
  if (status === "REFUNDED") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-refunded",
      title: "Refund completed",
      message: "your rental payment has been marked as refunded.",
      eventTitle: "Refund completed",
      skipIfAlreadySent: true
    });
  }

  return payment;
}
