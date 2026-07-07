const container = document.querySelector(".container")

function generateGrid(size) {
    container.replaceChildren()
    for (let i = 0; i < size; i++) {
        const row = document.createElement("div")
        row.classList.add("row")
        for (let j = 0; j < size; j++) {
            const square = document.createElement("div")
            square.classList.add("square")
            row.appendChild(square)
        }
        container.appendChild(row)
    }
}


container.addEventListener("mouseover", function(e) {
    if (e.target.classList.contains("square")) {
        e.target.classList.add("hover")
    }
})

const newGrid = document.querySelector("#new")
newGrid.addEventListener("click", () => {
    const size = prompt("Grid size?")
    generateGrid(size)
})

generateGrid(16)