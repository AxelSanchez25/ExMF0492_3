import { Productos } from "@/lib/datos"
import Card from "./card"


export default async function Cards() {
    const results = await Productos();

    if (!results || results.length === 0) {
        return <div>No hay productos</div>;
    }

    return (
        <div className=" grid grid-cols-4 gap-5">
            {results.map(p => (
                <Card key={p.id} pro={p} />
            ))}
        </div>
    );
}