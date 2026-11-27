package bookApplicationProject.Repository;
import bookApplicationProject.Entity.Book;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Integer> {
   public Book findBookByTitle(String title);


   //  Book delete(Integer id);
}
