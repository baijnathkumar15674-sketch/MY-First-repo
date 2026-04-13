// Organization Data
const orgData = {
    "name": "CEO - John Doe",
    "class": "ceo",
    "children": [
        {
            "name": "HR Manager - Jane Smith",
            "class": "manager",
            "children": [
                {"name": "HR Executive - Alice", "class": "employee"},
                {"name": "HR Executive - Bob", "class": "employee"}
            ]
        },
        {
            "name": "Dev Manager - Mike Ross",
            "class": "manager",
            "children": [
                {"name": "Developer - Charlie", "class": "employee"},
                {"name": "Developer - Diana", "class": "employee"}
            ]
        }
    ]
};

// D3.js Tree Layout
const width = 1200;
const height = 800;

const svg = d3.select("#org-chart")
    .append("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`);

const tree = d3.tree().size([width * 0.8, height * 0.8]);
const root = d3.hierarchy(orgData);
const treeData = tree(root);

// Links (Lines between nodes)
svg.selectAll(".link")
    .data(treeData.links())
    .enter()
    .append("path")
    .attr("class", "link")
    .attr("d", d3.linkHorizontal()
        .x(d => d.y)
        .y(d => d.x));

// Nodes
const nodes = svg.selectAll(".node")
    .data(treeData.descendants())
    .enter()
    .append("g")
    .attr("transform", d => `translate(${d.y},${d.x})`);

nodes.append("rect")
    .attr("width", 180)
    .attr("height", 60)
    .attr("rx", 12)
    .attr("class", d => `node ${d.data.class}`);

nodes.append("text")
    .attr("x", 10)
    .attr("y", 25)
    .attr("font-size", "14px")
    .attr("font-weight", "bold")
    .text(d => d.data.name)
    .style("pointer-events", "none");