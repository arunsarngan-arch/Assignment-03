document.getElementById("red").onclick = function(){
                    this.style.backgroundColor = "Red";
                    this.style.color = "White";
                }
                document.getElementById("blue").onclick = function(){
                    this.style.backgroundColor = "Blue";
                    this.style.color = "White";
                }
                document.getElementById("green").onclick = function(){
                    this.style.backgroundColor = "Green";
                    this.style.color = "White";
                }
                document.getElementById("yellow").onclick = function(){
                    this.style.backgroundColor = "Yellow";
                    this.style.color = "Black";
                }

document.getElementById("button").addEventListener("click", () => {
    const val = document.getElementById("input").value;
    document.getElementById("title").innerHTML = "Hello, " + val;
});