
const test = {
    value: 'test_item',
    obj: { age: 18, place: 'CQ' },
    arr: [1, 2, [3, 4]]
}

//structuredClone()方法
const copy = structuredClone(test)
copy.obj = { age: 17 }
console.log(copy.obj)
console.log(test.obj)

//遍历
// 1.定义深拷贝函数
function DeepCopy(init) {

    // 2.判断原对象类型
    //非对象，如null、undefined、基本类型等直接返回原值
    if (typeof (init) === 'symbol') {
        return Symbol(init)
    }
    //symbol单独拿出来处理
    if (typeof (init) !== 'object' || typeof (init) !== 'function') {
        return init
    }
    //函数:引用等效深拷贝
    if (typeof (init) === 'function') {
        return init
    }
    // 3.初始化目标对象(数组[],对象{})
    //:处理函数、对象
    // 4.遍历原对象属性
    const newThing = Array.isArray(init) ? [] : {}
    for (const k in init) {
        // 5.递归处理属性值
        newThing[k] = DeepCopy(init[k])
    }
    // 6.返回目标对象
    return newThing
}

const COPY = DeepCopy(test)
console.log(COPY)