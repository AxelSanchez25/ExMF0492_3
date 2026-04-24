export default function Card({ pro }) {
    if (!pro) return null;

    return (
        <div>
            <div className="text-black overflow-hidden border rounded-3xl flex flex-col p-5">
                <h1>{pro.title}</h1>
                <img className="h-60" src={pro.image} alt="" />
                <p>{pro.description}</p>
                <p>{pro.category} </p>
                <strong>{pro.price} € </strong>
            </div>
        </div>
    );
}