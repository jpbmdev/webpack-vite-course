import _ from "lodash";

export default function () {
  console.log("executed");
  let p = document.createElement("p");
  p.innerText = _.join(["on-demand", "codes"], " ");
  document.body.append(p);
}
