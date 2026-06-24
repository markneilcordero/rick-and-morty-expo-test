import { CharacterResponse, StatusFilter } from "../types/character";

const BASE_URL = "https://rickandmortyapi.com/api";

interface FetchCharactersParams {
  page?: number;
  name?: string;
  status?: StatusFilter;
}

export async function fetchCharacters({
  page = 1,
  name = "",
  status = "All",
}: FetchCharactersParams): Promise<CharacterResponse> {
  const params = new URLSearchParams();

  params.append("page", String(page));

  if (name.trim()) {
    params.append("name", name.trim());
  }

  if (status !== "All") {
    params.append("status", status.toLowerCase());
  }

  const response = await fetch(`${BASE_URL}/character?${params.toString()}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("No characters found. Try another search.");
    }

    throw new Error("Something went wrong while fetching characters.");
  }

  return response.json();
}
