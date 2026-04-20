function minimalVaqt(vazifalar, cooldown) {
    vazifalar.sort((a, b) => a - b);
    let minimalVaqt = vazifalar[0];
    let so'nggiBajarilganVazifa = vazifalar[0];
    for (let i = 1; i < vazifalar.length; i++) {
        if (vazifalar[i] - so'nggiBajarilganVazifa > cooldown) {
            minimalVaqt += vazifalar[i] - so'nggiBajarilganVazifa;
            so'nggiBajarilganVazifa = vazifalar[i];
        }
    }
    return minimalVaqt;
}

let vazifalar = [1, 2, 3, 4, 5];
let cooldown = 2;
console.log(minimalVaqt(vazifalar, cooldown));
```

```javascript
function minimalVaqt(vazifalar, cooldown) {
    let so'nggiBajarilganVazifa = vazifalar[0];
    let minimalVaqt = vazifalar[0];
    for (let i = 1; i < vazifalar.length; i++) {
        if (vazifalar[i] - so'nggiBajarilganVazifa > cooldown) {
            minimalVaqt += vazifalar[i] - so'nggiBajarilganVazifa;
            so'nggiBajarilganVazifa = vazifalar[i];
        }
    }
    return minimalVaqt;
}

let vazifalar = [1, 2, 3, 4, 5];
let cooldown = 2;
console.log(minimalVaqt(vazifalar, cooldown));
