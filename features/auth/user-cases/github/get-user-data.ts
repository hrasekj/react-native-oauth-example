import type { IUser } from '../../domain/user';

export async function getUserData(token: { accessToken: string }): Promise<IUser> {
  const response = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token.accessToken}`,
    },
  });

  const data = await response.json();

  return {
    id: data.id,
    email: data.email,
    name: data.name,
    avatar: { uri: data.avatar_url },
  };
}
