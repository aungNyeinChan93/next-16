
class TestFetchPage {
    public recipes: any[] = [];

    public static async create() {
        const instance = new TestFetchPage();
        instance.recipes = await instance.getAllRecipes();
        return instance;
    }

    constructor() { }

    private async getAllRecipes() {
        const { recipes } = await fetch(`https://dummyjson.com/recipes`).then(res => res.json());
        return recipes;
    }
};
// (async () => {
//     const result = await TestFetchPage.create();
//     console.log(JSON.stringify(result, null, 2));
// })()



class OptionTwo {
    public recipes: any[] = [];

    constructor() { };

    private async fetchData() {
        const { recipes } = await fetch(`https://dummyjson.com/recipes`).then(res => res.json());
        return recipes;
    };

    public async init() {
        this.recipes = await this.fetchData();
        return this;
    }
};
(async () => {
    let two = new OptionTwo();
    two = await two.init();
    console.log(JSON.stringify(two?.recipes, null, 2));
})()
