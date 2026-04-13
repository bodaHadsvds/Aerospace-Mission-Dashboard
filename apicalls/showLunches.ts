
export const showLaunches = async (id: string) => {
  const res = await fetch(`https://api.spacexdata.com/v4/launches/${id}`, {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch launch");
  }

  return res.json();
};