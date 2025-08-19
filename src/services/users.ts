import { User } from "@/types/user/user.type";

const BASE_URL = process.env.NEXT_API_URL
console.log(BASE_URL)

export const getAllUsers = async (): Promise<User[] | undefined> => {
  try {
    const response = await fetch(`${BASE_URL}user`)

    if(!response.ok) {
      throw new Error("Error getting users");
    }
    
    const data = await response.json()

    console.log('Data', data.data);

    return data.data
  } catch (err) {
    console.error('Error getting the users', err)
  }
}

export const getUser = async (id: string): Promise<User | undefined> => {
  try {
    const response = await fetch(`${BASE_URL}user/${id}`)

    if(!response.ok) {
      throw new Error("Error getting users");
    }
    
    const data = await response.json()

    console.log('Data', data.data);

    return data.data
  } catch (err) {
    console.error('Error getting the users', err)
  }
}