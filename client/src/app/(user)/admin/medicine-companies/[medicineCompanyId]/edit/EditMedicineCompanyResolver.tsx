import { notFound } from "next/navigation";
import EditMedicineCompanyForm from "@/app/(user)/admin/medicine-companies/[medicineCompanyId]/edit/EditMedicineCompanyForm";

interface Props {
  params: Promise<{ medicineCompanyId: string }>;
}

const EditMedicineCompanyResolver = async ({ params }: Props) => {
  const { medicineCompanyId } = await params;
  const parsedMedicineCompanyId = Number(medicineCompanyId);

  if (!Number.isInteger(parsedMedicineCompanyId)) {
    notFound();
  }

  return <EditMedicineCompanyForm medicineCompanyId={parsedMedicineCompanyId} />;
};

export default EditMedicineCompanyResolver;
