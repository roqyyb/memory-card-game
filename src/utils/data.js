import anneImg from "../assets/anne.d9d14c90.jpg";
import croakerImg from "../assets/croaker.824ac0d7.png";
import grimeleeImg from "../assets/grime.6e597003.png";
import hoppopImg from "../assets/hoppop.5badcd86.png";
import loggleImg from "../assets/loggle.c5790b4e.png";
import maddieImg from "../assets/maddie.794635a6.jpg";
import pollyImg from "../assets/polly.7702daf7.png";
import sashaImg from "../assets/sasha.5e94ec83.jpg";
import sprigImg from "../assets/sprig.57a1fbf3.png";
import sylviaImg from "../assets/sylvia.fc5ee06d.png";
import toadstoolImg from "../assets/toadstool.2b499bfe.jpg";
import wallyImg from "../assets/wally.8036609c.png";
import _ from "lodash";

const data = [
  {
    name: "Anne",
    image: anneImg,
  },
  {
    name: "Croaker",
    image: croakerImg,
  },
  {
    name: "Grimelee",
    image: grimeleeImg,
  },
  {
    name: "Hop Pop",
    image: hoppopImg,
  },
  {
    name: "Loggle",
    image: loggleImg,
  },
  {
    name: "Maddie",
    image: maddieImg,
  },
  {
    name: "Polly",
    image: pollyImg,
  },
  {
    name: "Sasha",
    image: sashaImg,
  },
  {
    name: "Sprig",
    image: sprigImg,
  },
  {
    name: "Sylvia",
    image: sylviaImg,
  },
  {
    name: "Toadstool",
    image: toadstoolImg,
  },
  {
    name: "Wally",
    image: wallyImg,
  },
];

function shuffleData(data) {
  return _.shuffle(data);
}

export { data, shuffleData };
