
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                bat 'npm install'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test --if-present'
            }
        }

        stage('Trivy Dependency Scan') {
            steps {
                bat '"C:\\Users\\ANNAPOORNESHWARI\\AppData\\Local\\Microsoft\\WinGet\\Packages\\AquaSecurity.Trivy_Microsoft.Winget.Source_8wekyb3d8bbwe\\trivy.exe" fs --scanners vuln --severity HIGH,CRITICAL --exit-code 1 .'
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker build -t hello-devops:v1 .'
            }
        }

        stage('Docker Run') {
            steps {
                script {
                    def status = bat(
                        returnStatus: true,
                        script: 'docker rm -f hello-devops-container'
                    )

                    if (status != 0) {
                        echo 'No existing container to remove.'
                    }

                    bat 'docker run -d --name hello-devops-container -p 3000:3000 hello-devops:v1'
                }
            }
        }
    }
}
