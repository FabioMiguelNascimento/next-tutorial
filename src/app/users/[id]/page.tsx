import { getUser } from "@/services/users";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function User({ params }: PageProps) {
  const { id } = await params;

  const renderContent = async () => {
    const user = await getUser(id);

    if (!user) return notFound();

    return (
      <>
        <h2>Dados do usuario {user?.name}</h2>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Phone:</strong> {user?.phone}
        </p>
      </>
    );
  };

  return <div>{renderContent()}</div>;
}
