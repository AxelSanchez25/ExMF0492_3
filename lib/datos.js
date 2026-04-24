export async function Productos() {
  try {
    const res = await fetch(`https://fakestoreapi.com/products`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error en la petición:", error);
    return []; 
  }
}