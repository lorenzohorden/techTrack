
    {#if year}
        <h2>De top 10 beste films van {year}</h2>
    {/if}

    <svg class="visualisation"></svg>

<style>
    svg {
        width: 40em;
        height: 20em;
        background-color: var(--primary-color);
        display: none;
    }
</style>

<script>
    import * as d3 from "d3"
    import {onMount} from "svelte"
    import {cleanData} from "./functions/cleanData"
    import {filterDataByYear} from "./functions/filterDataByYear"
    import {makeTop10} from "./functions/makeTop10"
    export let data = []

    let year

    function createVisualisation() {
        const filteredData = makeTop10(filterDataByYear(cleanData(data), parseInt(document.querySelector(".visualisation").id)))
        year = filteredData[0].year


        const padding = 10
        const width = 600
        const height = 300
        const gap = 5
        const barHeight = ((height - padding * 2) - gap * 9) / 10

        // SVG klaar maken
        d3.select(".visualisation").selectAll("*").remove()
        d3.select(".visualisation").style("display", "block")



        //lijnen maken
        const lines = d3.range(0, 11)
        const xScale = d3.scaleLinear().domain([0, 10]).range([padding, width + padding * 2])
        
        d3.select(".visualisation")
            .append("g")
            .selectAll("line")
            .data(lines)
            .enter()
            .append("line")
            .attr("x1", d => xScale(d))
            .attr("x2", d => xScale(d))
            .attr("y1", padding)
            .attr("y2", height - padding)
            .attr("stroke", "white")
            .attr("stroke-width", 1)
        
        
        //bars aanmaken
        d3.select(".visualisation")
            .selectAll("rect")
            .data(filteredData)
            .join("rect")
            .attr("width", (d) => d.rating * ((width - padding) / 10))
            .attr("height", barHeight)
            .attr("y", (d, i) => i * (barHeight + gap)+ padding)
            .attr("x", padding)
            .attr("fill", "#F2D0A7")
            .transition()
            .duration(500)
        
        
        //titels in de bars zetten
        d3.select(".visualisation")
            .selectAll("text")
            .data(filteredData)
            .join("text")
            .text((d, i) => `${i + 1}: ${d.title}`)
            .attr("y", (d, i) => i * (barHeight + gap) + padding)
            .attr("transform", `translate(0,${barHeight * .5 + (barHeight - 16) / 2 + 2})`)
            .attr("x", padding + 5)
            .attr("font-family", "Poppins")
            .attr("fill", "#590202")
        
        
        //cijfers in de bars zetten
        d3.select(".visualisation")
            .append("g")
            .selectAll("text")
            .data(filteredData)
            .join("text")
            .text((d) => d.rating)
            .attr("y", (d, i) => i * (barHeight + gap) + padding)
            .attr("transform", `translate(0,${barHeight * .5 + (barHeight - 16) / 2 + 2})`)
            .attr("x", (d) => d.rating * (width / 10) - 5)
            .attr("text-anchor", "end")
            .attr("font-family", "Poppins")
            .attr("fill", "#590202")


        //scale maken        
        d3.select(".visualisation")
            .append("g")
            .call(d3.axisBottom(xScale))
            .attr("transform", `translate(0, ${height - padding})`)
            .selectAll("path, line")
            .attr("stroke", "white")
        d3.select(".visualisation") // nummering wit maken
            .selectAll(".tick text")
            .attr("fill", "white")
    }

        onMount(() => {
            const svg = document.querySelector(".visualisation")
            if (!svg) return

            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === "attributes" && mutation.attributeName === "id") {
                        createVisualisation()
                    }
                })
            })

            observer.observe(svg, { attributes: true })
        })
</script>