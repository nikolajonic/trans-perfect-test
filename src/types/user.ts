export type User = {
  id: number;
  name?: string;
  email: string;
  phone: string;
  username: string;
  address: { street: string; suite: string; city: string; zipcode: string };
  company: { name: string; catchPhrase: string; bs: string };
  website: string;
};

export type UsersState = {
  list: User[];
  loading: boolean;
  error: string | null;
  searchString: string;
};
