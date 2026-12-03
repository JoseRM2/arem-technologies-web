"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface FormActionState {
  error?: string;
  success?: boolean;
}

export async function sendContactEmail(
  _prevState: FormActionState | null,
  formData: FormData
): Promise<FormActionState> {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = (formData.get("phone") as string) || "No proporcionado";
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
      return { error: "Nombre, correo y mensaje son obligatorios." };
    }

    const data = await resend.emails.send({
      from: "Contacto AREM <contacto@aremtech.com.mx>",
      to: "jrealmedina@gmail.com",
      subject: `Nuevo mensaje de contacto de ${name}`,
      text: `Nombre: ${name}\nEmail: ${email}\nTeléfono/WhatsApp: ${phone}\n\nMensaje:\n${message}`,
    });

    if (data.error) {
      return { error: data.error.message };
    }

    return { success: true };
  } catch {
    return { error: "Hubo un error al enviar el mensaje. Inténtalo más tarde." };
  }
}

export async function sendAuditEmail(
  _prevState: FormActionState | null,
  formData: FormData
): Promise<FormActionState> {
  try {
    const name = formData.get("name") as string;
    const company = formData.get("company") as string;
    const email = formData.get("email") as string;
    const phone = (formData.get("phone") as string) || "No proporcionado";
    const challenge = formData.get("challenge") as string;

    if (!name || !email || !company || !challenge) {
      return { error: "Todos los campos obligatorios deben completarse." };
    }

    const data = await resend.emails.send({
      from: "Auditoría AREM <auditoria@aremtech.com.mx>",
      to: "jrealmedina@gmail.com",
      subject: `Solicitud de Auditoría de ${company}`,
      text: `Nombre: ${name}\nEmpresa: ${company}\nEmail: ${email}\nTeléfono/WhatsApp: ${phone}\n\nDesafío Operativo:\n${challenge}`,
    });

    if (data.error) {
      return { error: data.error.message };
    }

    return { success: true };
  } catch {
    return { error: "Hubo un error al procesar tu solicitud. Inténtalo más tarde." };
  }
}
