pipeline {
  agent any

  tools {
    nodejs 'node24'
  }

  options {
    skipDefaultCheckout()
  }

  stages {
    stage('Comprobar entorno') {
      steps {
        echo 'Repositorio descargado'
        sh 'ls -la'
        sh 'docker version'
      }
    }
  }
}