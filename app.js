const list=document.getElementById('list');
let tasks=[];
try{
    const saved=JSON.parse(localStorage.getItem('practice-tasks')||'[]');
    if(Array.isArray(saved))tasks=saved.filter(x=>typeof x==='string');
}
catch{}
function save(){localStorage.setItem('practice-tasks',JSON.stringify(tasks));

}
function render()
{
    list.replaceChildren();
    tasks.forEach((text,index)=>{const row=document.createElement('li');
    row.textContent=text;

    //list item styling
    let rowStyle = row.style;
    rowStyle.backgroundColor = '#599eda';
    rowStyle.color = 'white';
    rowStyle.display = 'flex';
    rowStyle.justifyContent = 'space-between';
    rowStyle.alignItems = 'center';
    rowStyle.padding = '10px';
    rowStyle.borderBottom = '1px solid #ccc';
    rowStyle.width = '100%';
    rowStyle.paddingLeft = '20px';
    rowStyle.borderRadius = '10px';
    rowStyle.marginBottom = '10px';
    rowStyle.border = '2px solid #040112';
    rowStyle.color = '#040112';
    rowStyle.width = '300px';
    const button=document.createElement('button');
    button.textContent='Delete';button.onclick=()=>{
        tasks.splice(index, 1);
        save();
        render();
    };

    
    // styleling in button 
    let buttonStyle = button.style;
    buttonStyle.backgroundColor = '#ff4d4d';
    buttonStyle.color = 'white';
    buttonStyle.border = 'none';
    buttonStyle.padding = '5px 10px';
    buttonStyle.borderRadius = '5px';
    buttonStyle.cursor = 'pointer';
    buttonStyle.marginLeft = '10px';
    

    row.append(button);list.append(row);});}
document.getElementById('form').onsubmit=e=>{e.preventDefault();
    const input=document.getElementById('text'),
    text=input.value.trim();
    if(!text)return;
    tasks.push(text);
    save();
    render();
    input.value='';        

};
render();

const mediaQuery = window.matchMedia('(max-width: 600px)');

function handleMediaQueryChange(e) {

    list.querySelectorAll('.row').forEach(row => {

        if (e.matches) {
            row.style.width = '100%';
        } 
        else {
            row.style.width = '600px';
        }

    });

}

handleMediaQueryChange(mediaQuery);

mediaQuery.addEventListener('change', handleMediaQueryChange);
