const inputs = document.querySelectorAll('.controls input');

function handleAdjustments(){
    // console.log(this.value);

    const unit = this.dataset.sizing || '';
    // console.log(unit);

    document.documentElement.style.setProperty(`--${this.name}`, this.value + unit);
}

inputs.forEach(input => input.addEventListener('change', handleAdjustments));
inputs.forEach(input => input.addEventListener('mousemove', handleAdjustments));