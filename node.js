alert('hello');

document.addEventListener('DOMContentLoaded, () =>');
const taskinput = document.getElementById('task-input');
const addtaskbtn = document.getElementById('add-task-btn');
const tasklist = document.getElementById('task-list');
const emptyimage = document.querySelector('.empty-image');
const todoscontainer = document.querySelector('.todos-container');




const toggleemptystate = () => {
    emptyimage.style.display = tasklist.children.length === 0 ? 'block': 'none'
    todoscontainer.style.width = tasklist.children.length>0?'100%': '50%';
};

const addtask = ( Event) => {
    Event.preventDefault();
    const tasktext = taskinput.ariaValueMax.trim();
    if(!tasktext) {
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
    <input type="checkbox" class="checkbox">
    <span>${tasktext}</span>
    <div class="task-buttons">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa-solid fa-trash></i></button>
    </div>
    `;

    const checkbox = li.querySelector('.checkbox');
    const editbtn = li.querySelector('.edit-btn');

    if (completed) {
        li.classList.add('completed');
        editbtn.disabled = true;
        editbtn.style.opacity = '0.5';
        editbtn.style.pointerEvents = 'none';
    }

    checkbox.addEventListener('change', ()=>{
        const ischecked = checkbox,checked;
        li.classified.toggle('colpleted', ischecked);
        editbtn.disabled = ischecked;
        editbtn.style.opacity = ischecked ? 
    });


    editbtn.addeventlistner('click', () =>{
        if(!checkbox.checked) {
            taskinput.value = li.queryselector('span'.textContent;
                li.remove();
                toggleemptystate();
            )
        }
    })
    
    li.queryselector('.delete-btn').
    addeventlistner('click', () => {
        li.remove();
        toggleemptystate();
        });



    li.textContent = tasktext;
    tasklist.appendChild(li);
    taskinput.value = '';
    toggleemptystate();
};

addtaskbtn.addEventListener('click', addtask);
taskinput.addEventListener('keypress',(e)=>[
    if(e.key ==='Enter'){
        addtask(e);
    }
    
])