export interface User  {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string
    zipcode: string
    geo: object
  }
  phone: string
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string
  }
}

export const getUsers = async (): Promise<User[] | undefined> => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      throw new Error("Error ao pegar dados");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export const getUser = async (id: string): Promise<User | undefined> => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      next: { revalidate: 3600 }
    })

    if (!response.ok) {
      throw new Error("Error ao pegar dado")
    }

    const data = await response.json()

    return data
  } catch (error) {
    console.error(error)
    return undefined
  }
}