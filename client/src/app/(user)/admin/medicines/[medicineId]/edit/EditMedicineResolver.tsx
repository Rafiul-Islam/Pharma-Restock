import { notFound } from "next/navigation";
import EditMedicineForm from "@/app/(user)/admin/medicines/[medicineId]/edit/EditMedicineForm";

interface Props {
  params: Promise<{ medicineId: string }>;
}

const EditMedicineResolver = async ({ params }: Props) => {
  const { medicineId } = await params;
  const parsedMedicineId = Number(medicineId);

  if (!Number.isInteger(parsedMedicineId)) {
    notFound();
  }

  return <EditMedicineForm medicineId={parsedMedicineId} />;
};

export default EditMedicineResolver;
