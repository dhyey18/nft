### Requirements

* `kubectl`
* AWS CLI
* `helm` v3
* `k9s`

### Install `helm`

```
curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/master/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh
```

### Install AWS CLI

* MacOS
    ```
    curl "https://awscli.amazonaws.com/AWSCLIV2.pkg" -o "AWSCLIV2.pkg"
    sudo installer -pkg AWSCLIV2.pkg -target /
    ```

### Install `k9s`

* MacOs
    ```
    brew install k9s
    ```

### Deploy cluster

```
make deploy
```

