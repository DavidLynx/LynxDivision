import { EditorialCase } from "@/components/editorial/EditorialCase";
import { caseMetadata, caseParams, resolveCase, type CasePageProps } from "@/lib/project-page";

export const generateStaticParams = caseParams;
export const dynamicParams = false;
export const generateMetadata = (props: Pick<CasePageProps, "params">) => caseMetadata("en", props);

export default async function Page(props: CasePageProps) {
  return <EditorialCase locale="en" project={await resolveCase(props)} />;
}
