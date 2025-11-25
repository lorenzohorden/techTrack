<h2>Beste films van elk jaar</h2>

<section>
    <svg id="newChart"></svg>
</section>

<style>
    h2 {
        align-self: center;
        color: var(--secondary-color);
        font-weight: bold;
    }

    section {
        max-width: 100%;
        overflow: scroll;
        display: flex;
        flex-direction: column;
    }

    :global(.title) {
        font-weight: bold;
        max-width: 2em;
    }

    :global(.year) {
        fill: black;
    }
</style>

<script>
    import * as d3 from "d3"
    import { onMount } from "svelte"
    import {cleanData} from "./functions/cleanData"
    import {filterDataByYear} from "./functions/filterDataByYear"
    import {makeTop10} from "./functions/makeTop10"

    export let data = []

    let modifiedData = []
    let useableData = []
    let beginYear
    let endYear
    let averageRatingArray

    onMount(() => {
        modifiedData = cleanData(data)
        useableData = bestFilmsByYear(modifiedData)
        beginYear = Math.min(...modifiedData.map(obj => obj.year))
        endYear = Math.max(...modifiedData.map(obj => obj.year))
        averageRatingArray = getAverage(modifiedData, beginYear, endYear)

        makeChart(useableData)
    })

    // nieuw!!
    function makeChart(data) {
        console.log(data)

        // dimensions etc.
        const svgHeight = 400
        const barWidth = 200
        const barGap = 5

        // scale to calculate bar height
        const yScale = d3.scaleLinear()
            .domain([0, 10])
            .range([0, svgHeight])

        const amountOfYears = data.length
        const chart = d3.select("#newChart").attr("height", svgHeight).attr("width", data.length * (barWidth + barGap) - barGap)


        // each group contains image, overlay and text
        const groups = chart.selectAll("g")
            .data(data)
            .enter()
            .append("g")
            .attr("transform", (d, i) => `translate(${i * (barWidth + barGap)}, ${svgHeight - yScale(d.rating)})`)
            .attr("cursor", "pointer")

        groups.append("image")
            .attr("href", d => d.imgUrl)
            .attr("width", barWidth)
            .attr("height", d => yScale(d.rating))
            .attr("preserveAspectRatio", "none")

        const overlay = groups.append("rect")
            .attr("class", "overlay")
            .attr("width", barWidth)
            .attr("height", d => yScale(d.rating))
            .attr("fill", "black")
            .attr("opacity", 0)

        const title = groups.append("text")
            .attr("class", "title")
            .attr("x", barWidth / 2)
            .attr("y", 20)
            .attr("text-anchor", "middle")
            .attr("fill", "white")
            .attr("opacity", 0)
            .style("font-size", "1em")
            .text(d => d.title)

        const rating = groups.append("text")
            .attr("class", "score")
            .attr("x", barWidth / 2)
            .attr("y", 36)
            .attr("text-anchor", "middle")
            .attr("fill", "white")
            .attr("opacity", 0)
            .style("font-size", ".75em")
            .text(d => d.rating)

        // date outside of group because of height
        chart.selectAll(".year")
            .data(data)
            .enter()
            .append("text")
            .attr("class", "year")
            .attr("x", (d, i) => i * (barWidth + barGap) + .5 * barWidth)
            .attr("y", 20)
            .attr("text-anchor", "middle")
            .text(d => d.year)
            

        // events
        groups
            // show overlay on hover
            .on("mouseover", function () {
                const g = d3.select(this);

                g.select(".overlay")
                    .transition().duration(150)
                    .attr("opacity", 0.6);

                g.select(".title")
                    .transition().duration(150)
                    .attr("opacity", 1);

                g.select(".score")
                    .transition().duration(150)
                    .attr("opacity", 1);
            })
            .on("mouseout", function () {
                const g = d3.select(this);

                g.select(".overlay")
                    .transition().duration(150)
                    .attr("opacity", 0);

                g.select(".title")
                    .transition().duration(150)
                    .attr("opacity", 0);

                g.select(".score")
                    .transition().duration(150)
                    .attr("opacity", 0);
            })

            // add extra visualisation if you click on a bar
            .on("click", function (event, d){
                console.log(d.year)
                console.log(makeTop10(filterDataByYear(modifiedData, d.year)))
                d3.select(".visualisation").attr("id", d.year)
            })

    }

    function bestFilmsByYear(data) {
        // group movies by year
        const grouped = data.reduce((acc, film) => {
            if (!acc[film.year]) acc[film.year] = [];
            acc[film.year].push(film);
            return acc;
        }, {});

        // get best scorer for each year
        const bestPerYear = Object.entries(grouped).map(([year, films]) => {
            const bestFilm = films.reduce((a, b) => (b.rating > a.rating ? b : a));
            return { year: Number(year), ...bestFilm };
        });

        // sort best movie chronologically by year
        bestPerYear.sort((a, b) => a.year - b.year);

        return bestPerYear;
    }

    function getAverage(modifiedData, beginYear, endYear){
        let returnArray = []
        for (let year = beginYear; year <= endYear; year++) {
        const moviesOfYear = modifiedData.filter(obj => obj.year === year)
        let yearAverage = 0
        let yearAmount = 0
        moviesOfYear.forEach((movie) => {
            yearAverage += movie.rating
            yearAmount += 1
        })
        yearAverage = (yearAverage / moviesOfYear.length).toFixed(1)
        const object = {
            "year": year,
            "rating": yearAverage,
            "amount": yearAmount
        }
        returnArray.push(object)
        }
        return(returnArray)
    }
</script>