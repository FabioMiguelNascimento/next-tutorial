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
          <strong>Username:</strong> {user?.username}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Phone:</strong> {user?.phone}
        </p>
        <p>
          <strong>Website:</strong> {user?.website}
        </p>

        <h3>Endereço</h3>
        <p>
          <strong>Rua:</strong> {user?.address.street}, {user?.address.suite}
        </p>
        <p>
          <strong>Cidade:</strong> {user?.address.city}
        </p>
        <p>
          <strong>CEP:</strong> {user?.address.zipcode}
        </p>

        <h3>Empresa</h3>
        <p>
          <strong>Nome:</strong> {user?.company.name}
        </p>
        <p>
          <strong>Slogan:</strong> {user?.company.catchPhrase}
        </p>
        <p>
          <strong>Negócio:</strong> {user?.company.bs}
        </p>
      </>
    );
  };

  return <div>{renderContent()}</div>;
}
