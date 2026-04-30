arduino-cli config init --overwrite
arduino-cli config set network.connection_timeout 120s
arduino-cli config set network.read_timeout 600s

arduino-cli core update-index
arduino-cli core install esp32:esp32@3.3.6