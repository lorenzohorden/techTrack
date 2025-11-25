export function makeTop10(data) {
    const top10 = data
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10)
    
    return top10
}