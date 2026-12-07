//vscode sees the package differently because
//it's looking at the context of teh whole project
//dont worry
package com.algorithm_task_force;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AuthBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(AuthBackendApplication.class, args);
	}

}
