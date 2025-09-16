const Eris = require("eris");
const keepAlive = require("./server");
keepAlive();

const bot = new Eris("MTE2MDI0NTY2Nzc3MjQ5ODAxMg.GaqKNj.uJVFp1zVr_4DiE1Hzn1CTuIQvsSHtWU6Gqfx6Q");

bot.connect();
