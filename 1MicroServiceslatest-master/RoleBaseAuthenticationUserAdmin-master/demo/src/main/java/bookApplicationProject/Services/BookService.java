package bookApplicationProject.Services;
import bookApplicationProject.Entity.Book;
import bookApplicationProject.Repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;

import java.util.List;

@Service
public class BookService {
    @Autowired
    BookRepository bookRepository;
    public Book addBook(Book book){

        return bookRepository.save(book);
    }

    public Book getBookByName(String name) {
        return bookRepository.findBookByTitle(name);
    }


    public Book updateBook(Book book) {
        return bookRepository.save(book);
    }

    public void deleteBook(Integer id) {
       bookRepository.deleteById(id);
    }

    //url mapping for pagination
    public Page<Book> getAllBooks(int page, int size){

        Pageable pageable = PageRequest.of(page, size);

        return bookRepository.findAll(pageable);
    }

    public List<Book> sortBooks(){

        return bookRepository.findAll(Sort.by(Sort.Direction.ASC, "author"));
    }

    //hardcode for pagnation
    public Page<Book> getBooks(){

        Pageable pageable = PageRequest.of(0, 5);

        return bookRepository.findAll(pageable);
    }


}
