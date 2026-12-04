"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminPage } from "@/lib/server/auth/page";
import { hasDatabaseUrl } from "@/lib/server/db/prisma";
import { recordAuditLog } from "@/lib/server/modules/audit/audit.service";
import { updateBusinessSettings } from "@/lib/server/modules/settings/settings.service";
function text(data:FormData,key:string){const v=data.get(key);return typeof v==="string"?v.trim():"";}
function optionalText(data:FormData,key:string){return text(data,key)||undefined;}
function redirectIfNoDatabase(path:string){if(!hasDatabaseUrl())redirect(path+"?error=database");}
export async function updateSettingsAction(formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/settings");

  const settings = await updateBusinessSettings({
    contact: {
      email: text(formData, "email"),
      phone: optionalText(formData, "phone"),
      market: optionalText(formData, "market") ?? "Nigeria"
    },
    bankTransfer: {
      details: optionalText(formData, "bank")
    },
    emailTemplates: {
      notes: optionalText(formData, "emailTemplates")
    }
  });

  await recordAuditLog(session, {
    action: "settings.update",
    entityType: "BusinessSetting",
    metadata: { contactEmail: settings.contact.email }
  });

  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}
