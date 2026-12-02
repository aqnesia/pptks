export interface HasilKirimFormulir {
  ok: boolean;
  pesan: string;
}

export async function kirimDataFormulir(params: {
  jenis: "perusahaan" | "kandidat";
  formulir: HTMLFormElement;
  recaptchaToken: string;
}): Promise<HasilKirimFormulir> {
  const formData = new FormData(params.formulir);
  const website = String(formData.get("website") || "");
  const data: Record<string, string> = {};

  formData.forEach((nilai, kunci) => {
    if (kunci !== "website" && kunci !== "persetujuan") {
      data[kunci] = String(nilai);
    }
  });

  const respon = await fetch("/api/kirim-formulir", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jenis: params.jenis,
      recaptchaToken: params.recaptchaToken,
      website,
      data,
    }),
  });

  const hasil = (await respon.json()) as Partial<HasilKirimFormulir>;
  return {
    ok: respon.ok && Boolean(hasil.ok),
    pesan:
      hasil.pesan ||
      (respon.ok
        ? "Data berhasil dikirim."
        : "Gagal mengirim formulir. Silakan coba lagi."),
  };
}
