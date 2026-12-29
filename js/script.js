const mario = document.querySelector('.mario');

const pipe = document.querySelector('.pipe');

const jump = () => {

    
    mario.classList.add('jump');

    setTimeout( () => {
            mario.classList.remove('jump');


        }, 500); 
    }

    const loop = setInterval( () => {

            const pipePosition = pipe.offsetLeft;
const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');



            if (pipePosition <= 145 && pipePosition > 0 && marioPosition < 97) {
                pipe.style.animation = 'none';
                pipe.style.left = `${pipePosition}px`;


                mario.style.animation = 'none';
                mario.style.bottom = `${marioPosition}px`;

                mario.src='./images/game-over.png';
              
                mario.style.marginLeft = '30px'

                clearInterval(loop);
            }


        }, 10); 


document.addEventListener('keydown', (event) => { if (event.code === 'Space' || event.key === ' ') { event.preventDefault(); jump(); } });
document.addEventListener('click', jump);
document.addEventListener('touchstart', (event) => { event.preventDefault(); jump(); }, { passive: false });


const jumpButton=document.querySelector('.jump-button'); if(jumpButton){jumpButton.addEventListener('click',jump); jumpButton.addEventListener('touchstart',(e)=>{e.preventDefault();jump();},{passive:false});}
