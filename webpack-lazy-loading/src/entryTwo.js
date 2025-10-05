import _ from "lodash";

let h1 = document.createElement("h1");
h1.innerText = _.join(["Page", "2"], " ");
document.body.append(h1);
