#! bin/bash
docker-compose -f docker-consumer-compose.yaml  down
docker-compose -f docker-consumer-compose.yaml build
docker-compose -f docker-consumer-compose.yaml  up