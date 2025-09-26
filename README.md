
# How to run

npm install

npm run dev (development)

API endpoints and example curl requests

Example curl requests
# create
```curl -X POST -H "Content-Type: application/json" -d '{"title":"Buy milk"}' http://localhost:3000/todos```


# list
```curl http://localhost:3000/todos```


# get
```curl http://localhost:3000/todos/<id>```


# update
```curl -X PUT -H "Content-Type: application/json" -d '{"completed":true}' http://localhost:3000/todos/<id>```


# delete
```curl -X DELETE http://localhost:3000/todos/<id>```

