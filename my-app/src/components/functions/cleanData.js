export function cleanData(data){
    let returnData = []
    data.forEach((movie) => {
    let newMovie = {
        "title": movie.title.originalTitleText.text,
        "year": movie.title.releaseYear.year,
        "rating": movie.title.ratingsSummary.aggregateRating,
        "voteCount": movie.title.ratingsSummary.voteCount,
        "imgUrl": movie.title.primaryImage.imageUrl
    }
    returnData.push(newMovie)
    })
    return(returnData)
}