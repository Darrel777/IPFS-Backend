export interface CreateCertificateInput {
  nama: string;
  nim: string;
  nomor_ijazah: string;
  cid: string;
  file_name?: string;
  mime_type?: string;
  file_size?: number;
  ledger_tx_id?: string;
}