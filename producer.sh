#! bin/bash
docker-compose -f docker-producer-compose.yml down
docker volume rm microservices_kafka-data microservices_zookeeper-data
docker-compose -f docker-producer-compose.yml build
docker-compose -f docker-producer-compose.yml up