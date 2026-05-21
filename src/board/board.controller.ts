import { Controller, Get, Param } from '@nestjs/common';
import { BoardService } from './board.service';

@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}
  // constructor : 클래스가 생성될 때 실행되는 생성자
  // private : 매개변수로 받은 갑승ㄹ 클래스 내부의 private 속성으로 자동으로 선언
  // readonly : 이후에 이 속성을 수정할 수 없도록 (읽기 전용) 설정
  // boardService : 실제 주입받을 객체의 이름(이름은 자유롭게 작성할 수 있지만, 일반적으로 클래스명과 동일하게 기반, camelCase로 작성)
// BoardService : 주입받을 서비스의 타입(Nest.js가 이 타입을 보고 인스턴스를 찾아 주입)

  @Get()
  findAll() {
    return this.boardService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.boardService.findOne(id);
  }
}
