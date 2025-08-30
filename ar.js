$ = (queryString) => document.querySelector(queryString); //function queryString assigned to variable $ which gets the first mention of css class mentioned
const shift = (xyz) => (xyz+1) %360;
let xyz=0;
const animate = () => {
    xyz=shift(xyz);
    const color= `hsl(${xyz}, 65%, 45%)`;
    $('a-sphere').setAttribute('color',color);
    requestAnimationFrame(animate);
    //changes color 60 times per second with hue value added by 1 in every callback
};
requestAnimationFrame(animate);