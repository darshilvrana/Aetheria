plugins {
  alias(libs.plugins.android.application)
}

android {
  namespace = "com.aetheria.wargame"
  compileSdk = 37
  defaultConfig {
    applicationId = "com.aetheria.wargame"
    minSdk = 24
    targetSdk = 37
    versionCode = 2
    versionName = "1.0.1"
  }

  signingConfigs {
    val keystoreFile = rootProject.file("keystore/aetheria-release.jks")
    if (keystoreFile.exists()) {
      create("release") {
        storeFile = keystoreFile
        storePassword = System.getenv("AETHERIA_KEYSTORE_PASSWORD") ?: "aetheria2026"
        keyAlias = System.getenv("AETHERIA_KEY_ALIAS") ?: "aetheria"
        keyPassword = System.getenv("AETHERIA_KEY_PASSWORD") ?: "aetheria2026"
      }
    }
  }

  buildTypes {
    release {
      isMinifyEnabled = true
      isShrinkResources = true
      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
      signingConfigs.findByName("release")?.let { signingConfig = it }
    }
  }

  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }

  buildFeatures {
    compose = false
    aidl = false
    buildConfig = false
    shaders = false
  }

  packaging {
    resources {
      excludes += "/META-INF/{AL2.0,LGPL2.1}"
    }
  }
}

dependencies {
  implementation(libs.androidx.core.ktx)
  implementation(libs.androidx.activity.ktx)
}
