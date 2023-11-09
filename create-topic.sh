#!/bin/bash

# Wait for Kafka to be ready

sleep 20
docker-compose -f docker-topic-compose.yaml down
docker-compose -f docker-topic-compose.yaml build
docker-compose -f docker-topic-compose.yaml up
