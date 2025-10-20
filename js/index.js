let map = [
    {
        type: "wall",
        shape: [
            { type: "path", bounds: [53, 0, 0, 122, 109, 0, 57, 1, 108, 121, 1, 1, 53] },
            { type: "path", bounds: [54, 2, 2, 120, 24] },
            { type: "path", bounds: [56, 2, 107, 120, 104, 110, 96, 113, 98, 114, 99, 111, 97, 112, 98] }
        ]
    }
];
let maxHeight = 122;
let maxWidth = 109;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function coordsInList(coords, list) {
    return list.filter((item, _i, _arr) => item[0] == coords[0] && item[1] == coords[1]).length > 0;
}

function drawWall(tiles) {
    let map = document.querySelector(".map");

    let safeY = function(y) {
        return clamp(y, 0, maxHeight);
    }

    let safeX = function(x) {
        return clamp(x, 0, maxWidth);
    }

    let hasNeighbor = function(neighbor) {
        return coordsInList(neighbor, tiles);
    }

    for (let [x, y] of tiles) {
        let wall = document.createElement("div");
        wall.classList.add("tile");
        wall.classList.add("wall");
        let northWall = !hasNeighbor([x, safeY(y-1)]);
        if (northWall) {
            wall.classList.add("n");
        }
        let southWall = !hasNeighbor([x, safeY(y+1)]);
        if (southWall) {
            wall.classList.add("s");
        }
        let westWall = !hasNeighbor([safeX(x-1), y]);
        if (westWall) {
            wall.classList.add("w");
        }
        let eastWall = !hasNeighbor([safeX(x+1), y]);
        if (eastWall) {
            wall.classList.add("e");
        }
        let nwCorner = !northWall && !westWall && !hasNeighbor([safeX(x-1), safeY(y-1)]);
        if (nwCorner) {
            wall.classList.add("cnw");
        }
        let neCorner = !northWall && !eastWall && !hasNeighbor([safeX(x+1), safeY(y-1)]);
        if (neCorner) {
            wall.classList.add("cne");
        }
        let swCorner = !southWall && !westWall && !hasNeighbor([safeX(x-1), safeY(y+1)]);
        if (swCorner) {
            wall.classList.add("csw");
        }
        let seCorner = !southWall && !eastWall && !hasNeighbor([safeX(x+1), safeY(y+1)]);
        if (seCorner) {
            wall.classList.add("cse");
        }
        wall.style.top = y + "em";
        wall.style.left = x + "em";
        map.append(wall);
    }
}

function fillTilesFromShape(tiles, shape) {
    if (shape.type == "rect") {
        let [x1, y1, x2, y2] = shape.bounds;
        for (let y = y1; y <= y2; y++) {
            for (let x = x1; x <= x2; x++) {
                if (coordsInList([x, y], tiles)) {
                    continue;
                }
                tiles.push([x,y]);
            }
        }
    }
    if (shape.type == "path") {
        let xn = shape.bounds[0], x = xn;
        let yn = shape.bounds[1], y = yn;
        let inc;
        if (!coordsInList([x, y], tiles)) {
            tiles.push([x, y]);
        }
        for (let i in shape.bounds) {
            if (i < 2) {
                continue;
            }
            if (i % 2 == 0) {
                xn = shape.bounds[i];
                inc = xn > x ? 1 : -1;
                for (; x != xn; x += inc) {
                    if (coordsInList([x, y], tiles)) {
                        continue;
                    }
                    tiles.push([x, y]);
                }
                if (!coordsInList([x, y], tiles)) {
                    tiles.push([x, y]);
                }
            } else {
                yn = shape.bounds[i];
                inc = yn > y ? 1 : -1;
                for (; y != yn; y += inc) {
                    if (coordsInList([x, y], tiles)) {
                        continue;
                    }
                    tiles.push([x, y]);
                }
                if (!coordsInList([x, y], tiles)) {
                    tiles.push([x, y]);    
                }
            }
        }
    }
}

function iterateOverMap() {
    for (let obj of map) {
        if (obj.type == "wall") {
            obj.tiles = obj.tiles || [];
            for (let shape of obj.shape) {
                fillTilesFromShape(obj.tiles, shape);
            }
            drawWall(obj.tiles);
        }
    }
}

window.onload = function () {
    iterateOverMap();
};
