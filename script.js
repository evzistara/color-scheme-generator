const colorForm = document.querySelector("form");
const color1 = document.getElementById("c1")
const colorName1 = document.getElementById('n1')
const color2 = document.getElementById("c2")
const colorName2 = document.getElementById('n2')
const color3 = document.getElementById("c3")
const colorName3 = document.getElementById('n3')
const color4 = document.getElementById("c4")
const colorName4 = document.getElementById('n4')
const color5 = document.getElementById("c5")
const colorName5 = document.getElementById('n5')

 let colorArr = []

colorForm.addEventListener('submit', setBaseColor)

function setBaseColor(e){
 e.preventDefault();
    const colorData =  new FormData(colorForm);
    let pickedColor = colorData.get('color').slice(1)
    let pickedMode = colorData.get('color-theme')
    console.log(pickedMode)
    colorName1.textContent = `${colorData.get('color')}`
    color1.style.backgroundColor = `${colorData.get('color')}`

fetch(`https://www.thecolorapi.com/scheme?hex=${pickedColor}&mode=${pickedMode}&count=4`)
.then(res => res.json())
.then(data => { 
     data.colors.forEach( color => colorArr.push(color.hex.value))
color2.style.backgroundColor= `${colorArr[0]}`
colorName2.textContent = `${colorArr[0]}`
color3.style.backgroundColor= `${colorArr[1]}`
colorName3.textContent = `${colorArr[1]}`
color4.style.backgroundColor= `${colorArr[2]}`
colorName4.textContent = `${colorArr[2]}`
color5.style.backgroundColor= `${colorArr[3]}`
colorName5.textContent = `${colorArr[3]}`

colorArr = []
    }
)

}

