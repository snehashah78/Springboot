package bookApplicationProject;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class BookApplication {

        public static void main(String[] args) {
            //Dev d1=new Dev();   no need to create object mannual
            //Dev d1=null;      it will give an null pointer exception
           // d1.build();
            System.out.print("heeli this code is just for github");


           ApplicationContext context= SpringApplication.run(BookApplication.class, args);
           //System.out.println(book.getid());


        }
    }