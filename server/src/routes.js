// Coffee Routes
app.get('/coffees', CoffeeController.index)
app.get('/coffee/:coffeeId', CoffeeController.show)
app.post('/coffee', CoffeeController.create)
app.put('/coffee/:coffeeId', CoffeeController.put)
app.delete('/coffee/:coffeeId', CoffeeController.remove)
