export function Stats({ items }) {
    if (!items.length) return (
        <p className='stats'>
            <em>Start adding some items to your packing list 🚀</em>
        </p>
    );

    const itemsLength = items.length;
    const packedLength = items.filter((item) => item.packed).length;
    const percentage = Math.round((packedLength / itemsLength) * 100);

    return (
        <footer className="stats">
            <em>
                {percentage === 100 ? "you got everything! Ready to go ✈️" : `💼 You have ${itemsLength} items on your list,
        and you already packed ${packedLength} (${percentage}%).`}
            </em>
        </footer>
    );
}
