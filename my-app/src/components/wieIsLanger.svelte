<!-- HTML code -->
<section>
    <svg id="vector"></svg>

    <section id="done">
      <h2>Good</h2>
      <button id="resetButton">reset</button>
    </section>
    
    <section id="buttons">
      <button value="0" class="choose" id="left">left</button>
      <button value="1" class="choose" id="right">right</button>
    </section>
</section>

<script>
    import { onMount } from "svelte"
    import * as d3 from "d3"

    onMount(() => {
        // variabelen declareren

        function initializeChart() {
            const svgMarginTop = 10
            const svgMarginLeft = 30
            let celebrities = null
            // functies
            const xScale = d3.scaleLinear().domain([0, 260]).range([260, 0]);

            d3.select("#vector")
                .append("g")
                .call(d3.axisLeft(xScale))
                .attr("transform", `translate(${svgMarginLeft}, ${svgMarginTop})`)
        }

        initializeChart();
    })
</script>

<style>
    #vector {
        background-color: var(--primary-color);
        width: 16em;
        height: 18em;
    }

    #buttons {
        width: 16em;
        display: flex;
        justify-content: center;
    }

    .choose {
        width: 40%;
        border-radius: 0;
        border: 1px solid black;
        height: 3em;
        margin: 3px;
    }

    #done {
        position: absolute;
        background-color: grey;
        width: 10em;
        height: 10em;
        top: 14em;
        left: 4em;
        display: none;
        flex-direction: column;
        align-items: center
    }

    #resetButton {width: 6em}
</style>