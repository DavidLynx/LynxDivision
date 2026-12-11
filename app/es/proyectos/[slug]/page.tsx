import { EditorialCase } from "@/components/editorial/EditorialCase";
import { caseMetadata, caseParams, resolveCase, type CasePageProps } from "@/lib/project-page";

export const generateStaticParams = caseParams;
export const dynamicParams = false;
export const generateMetadata = (props: Pick<CasePageProps, "params">) => caseMetadata("es", props);

export default async function Page(props: CasePageProps) {
  return <EditorialCase locale="es" project={await resolveCase(props)} />;
}
