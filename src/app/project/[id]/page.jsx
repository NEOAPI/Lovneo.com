import ProjectDetails from '../../../views/ProjectDetails';

export function generateStaticParams() {
  return [
    { id: 'ai-solutions' },
    { id: 'mobile-apps' },
    { id: 'local-business' },
    { id: 'web-platforms' },
  ];
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ProjectDetails id={id} />;
}
