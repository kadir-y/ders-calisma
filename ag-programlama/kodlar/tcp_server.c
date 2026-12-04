#include <stdio.h>
#include <netdb.h>
#include <netinet/in.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/types.h>
#include <unistd.h> // read(), write(), close()
#define MAX 80
#define PORT 8080
#define SA struct sockaddr

// İstemci ve sunucu arasındaki sohbet için tasarlanmış fonksiyon.
void func(int connfd)
{
    char buff[MAX];
    int n;
    // infinite loop for chat
    for (;;) {
        bzero(buff, MAX);

        // istemciden gelen mesajı oku ve tampona kopyala
        read(connfd, buff, sizeof(buff));
        // istemci içeriklerini içeren yazdırma tamponu
        printf("From client: %s\t To client : ", buff);

        bzero(buff, MAX);
        n = 0;

        // sunucu mesajını tampon belleğe kopyala
        while ((buff[n++] = getchar()) != '\n');

        // ve bu tamponu istemciye gönder
        write(connfd, buff, sizeof(buff));

        // eğer mesaj "exit" içeriyorsa sunucudan çıkılır ve sohbet sonlandırılır.
        if (strncmp("exit", buff, 4) == 0) {
            printf("Server Exit...\n");
            break;
        }
    }
}

int main()
{
    int sockfd, connfd, len;
    struct sockaddr_in servaddr, cli;

    // Soket oluşturma ve doğrulama
    sockfd = socket(AF_INET, SOCK_STREAM, 0);

    if (sockfd == -1) {
        printf("socket creation failed...\n");
        exit(0);
    }
    else
        printf("Socket successfully created..\n");

    bzero(&servaddr, sizeof(servaddr));

    // IP, PORT adresi atama
    servaddr.sin_family = AF_INET;
    servaddr.sin_addr.s_addr = htonl(INADDR_ANY);
    servaddr.sin_port = htons(PORT);

    // Yeni oluşturulan soketin verilen IP'ye bağlanması ve doğrulanması
    if ((bind(sockfd, (SA*)&servaddr, sizeof(servaddr))) != 0) {
        printf("socket bind failed...\n");
        exit(0);
    }
    else
        printf("Socket successfully binded..\n");

    // Artık sunucu dinlemeye ve doğrulamaya hazır
    if ((listen(sockfd, 5)) != 0) {
        printf("Listen failed...\n");
        exit(0);
    }
    else
        printf("Server listening..\n");
    len = sizeof(cli);

    // İstemciden gelen veri paketini kabul etme ve doğrulama
    connfd = accept(sockfd, (SA*)&cli, &len);
    if (connfd < 0) {
        printf("server accept failed...\n");
        exit(0);
    }
    else
        printf("server accept the client...\n");

    // İstemci ve sunucu arasında sohbet etme fonksiyonu
    func(connfd);

    // Soketi Kapatma
    close(sockfd);
}
